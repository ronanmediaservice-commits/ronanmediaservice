// Instructions to create a new Sanity API Token with proper permissions
// 
// 1. Go to: https://www.sanity.io/manage/personal/tokens
// 2. Click "Add API token"
// 3. Give it a name: "Mediia Contact Form"
// 4. Select permissions: "Editor" (NOT Viewer)
// 5. Copy the token
// 6. Run: npx vercel env rm SANITY_API_TOKEN production
// 7. Run: npx vercel env add SANITY_API_TOKEN production
// 8. Paste the new token when prompted
// 9. Deploy: npx vercel --prod

console.log('Follow the instructions above to create a new Sanity API token');
