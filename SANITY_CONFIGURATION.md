# Sanity Configuration Guide

## Current Configuration (Updated: 2025-12-06)

Your Sanity project has been reconfigured with the following settings:

### Project Details
- **Project ID**: `3734mwt4`
- **Organization ID**: `o8k4tcjw4`
- **Dataset**: `production`
- **API Version**: `2025-12-06` (Latest)
- **Plan**: Growth Trial
- **Status**: Active

### Environment Variables

Create or update your `.env.local` file with the following variables:

```env
# Sanity Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=3734mwt4
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-12-06

# Sanity API Token (for write operations)
# Get this from: https://sanity.io/manage/personal/tokens
# Or from your project: https://sanity.io/organizations/o8k4tcjw4/project/3734mwt4/api
SANITY_API_TOKEN=your_token_here
```

### API Token Setup

Based on your screenshot, you have a token named "website-contact" with Editor permissions.

**To use the API token:**

1. Copy the token from the Sanity dashboard (the one shown in the yellow warning box)
2. Add it to your `.env.local` file as `SANITY_API_TOKEN`
3. **Important**: This is your only chance to copy the token. If you didn't save it, you'll need to create a new one.

**To create a new API token:**

1. Go to: https://sanity.io/organizations/o8k4tcjw4/project/3734mwt4/api
2. Click "Add API token"
3. Give it a name (e.g., "website-api")
4. Set permissions to "Editor" (for read/write access)
5. Copy the token immediately and add it to `.env.local`

### Configuration Files Updated

✅ **src/sanity/env.ts** - Updated with latest API version
✅ **sanity.config.ts** - Already properly configured
✅ **src/sanity/lib/client.ts** - Already properly configured

### Next Steps

1. **Update your `.env.local` file** with the environment variables above
2. **Add your API token** if you need write operations (e.g., contact form submissions)
3. **Restart your development server** to apply changes:
   ```bash
   npm run dev
   ```

### Accessing Sanity Studio

Your Sanity Studio is available at:
- Local: http://localhost:3000/studio
- Production: https://your-domain.com/studio

### Useful Links

- **Project Dashboard**: https://sanity.io/organizations/o8k4tcjw4/project/3734mwt4
- **API Settings**: https://sanity.io/organizations/o8k4tcjw4/project/3734mwt4/api
- **Datasets**: https://sanity.io/organizations/o8k4tcjw4/project/3734mwt4/datasets
- **API Documentation**: https://www.sanity.io/docs/api-versioning

### Troubleshooting

**If you get "Unauthorized" errors:**
- Make sure your `SANITY_API_TOKEN` is set in `.env.local`
- Verify the token has the correct permissions (Editor or Admin)
- Restart your development server after adding the token

**If data doesn't load:**
- Check that `NEXT_PUBLIC_SANITY_PROJECT_ID` matches `3734mwt4`
- Verify `NEXT_PUBLIC_SANITY_DATASET` is set to `production`
- Clear your browser cache and restart the dev server
