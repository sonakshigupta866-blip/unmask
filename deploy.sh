#!/usr/bin/env bash
# One-command deploy. Run from the repo root in AWS CloudShell (SAM CLI + AWS CLI are preinstalled).
#   ./deploy.sh                # deploy / update everything
#   ./deploy.sh --destroy      # delete everything
set -euo pipefail

STACK="${STACK_NAME:-unmask}"
REGION="${AWS_REGION:-us-east-1}"
MODEL_ID="${MODEL_ID:-amazon.nova-lite-v1:0}"

if [[ "${1:-}" == "--destroy" ]]; then
  BUCKET=$(aws cloudformation describe-stacks --stack-name "$STACK" --region "$REGION" \
    --query "Stacks[0].Outputs[?OutputKey=='SiteBucketName'].OutputValue" --output text 2>/dev/null || true)
  [[ -n "$BUCKET" && "$BUCKET" != "None" ]] && aws s3 rm "s3://$BUCKET" --recursive --region "$REGION"
  sam delete --stack-name "$STACK" --region "$REGION" --no-prompts
  exit 0
fi

echo "==> Deploying backend + hosting (stack: $STACK, region: $REGION, model: $MODEL_ID)"
sam deploy \
  --template-file template.yaml \
  --stack-name "$STACK" \
  --region "$REGION" \
  --capabilities CAPABILITY_IAM \
  --resolve-s3 \
  --parameter-overrides "ModelId=$MODEL_ID" \
  --no-confirm-changeset \
  --no-fail-on-empty-changeset

out() { aws cloudformation describe-stacks --stack-name "$STACK" --region "$REGION" \
  --query "Stacks[0].Outputs[?OutputKey=='$1'].OutputValue" --output text; }
API_URL=$(out ApiUrl); SITE_URL=$(out SiteUrl); BUCKET=$(out SiteBucketName); DIST=$(out DistributionId)

echo "==> Uploading frontend (API: $API_URL)"
BUILD=$(mktemp -d)
cp -r frontend/. "$BUILD/"
printf 'window.UNMASK_CONFIG = { apiUrl: "%s" };\n' "$API_URL" > "$BUILD/config.js"
aws s3 sync "$BUILD" "s3://$BUCKET" --delete --region "$REGION"
aws cloudfront create-invalidation --distribution-id "$DIST" --paths "/*" >/dev/null
rm -rf "$BUILD"

echo "==> Smoke test"
curl -s "$API_URL/health" && echo

cat <<EOF

✅ Deployed!
   Live app : $SITE_URL
   API      : $API_URL
(CloudFront can take a few minutes to start serving on the very first deploy.)
EOF
