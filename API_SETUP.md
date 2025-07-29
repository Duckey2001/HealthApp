# HealthConnect+ API Setup Guide

This guide will help you configure the required API keys to enable all features of HealthConnect+.

## 🔧 Required APIs

### 1. Google Maps API

**Purpose**: Interactive maps, location services, and directions
**Features**: Real-time provider locations, travel times, and navigation

**Setup Steps:**

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the following APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
4. Create credentials (API Key)
5. Restrict the API key to your domain for security
6. Add the key to your `.env.local` file

### 2. OpenAI API (ChatGPT)

**Purpose**: Advanced AI health assistance and natural language processing
**Features**: Intelligent symptom analysis, personalized health recommendations

**Setup Steps:**

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create an account or sign in
3. Navigate to API keys section
4. Create a new API key
5. Add billing information (required for API usage)
6. Add the key to your `.env.local` file

## 🔐 Environment Variables Setup

1. **Copy the example file:**

   ```bash
   cp .env .env.local
   ```

2. **Edit `.env.local` with your API keys:**

   ```env
   # Google Maps API Configuration
   VITE_GOOGLE_MAPS_API_KEY=YOUR_ACTUAL_GOOGLE_MAPS_API_KEY

   # OpenAI/ChatGPT API Configuration
   VITE_OPENAI_API_KEY=YOUR_ACTUAL_OPENAI_API_KEY

   # Feature Flags (set to true to enable)
   VITE_ENABLE_GOOGLE_MAPS=true
   VITE_ENABLE_AI_CHAT=true
   VITE_ENABLE_VIDEO_CALLS=true
   VITE_ENABLE_NOTIFICATIONS=true
   ```

3. **Restart your development server:**
   ```bash
   npm run dev
   ```

## 🔒 Security Best Practices

### For Development:

- Keep your `.env.local` file secure and never commit it to version control
- Use environment-specific API keys
- Enable API key restrictions in Google Cloud Console

### For Production:

- Use server-side API calls for OpenAI (currently configured for demo only)
- Implement proper API key rotation
- Use Firebase Functions or similar for secure API calls
- Enable CORS restrictions
- Monitor API usage and set billing alerts

## 📊 API Costs

### Google Maps API:

- **Free tier**: 28,000 map loads per month
- **Additional usage**: $7 per 1,000 map loads
- **Places API**: $17 per 1,000 requests

### OpenAI API:

- **GPT-3.5-turbo**: $0.002 per 1K tokens
- **Typical health query**: ~100-300 tokens
- **Estimated cost**: $0.0002-0.0006 per interaction

## 🚀 Feature Availability

| Feature                | Without APIs       | With Google Maps   | With OpenAI     | With Both          |
| ---------------------- | ------------------ | ------------------ | --------------- | ------------------ |
| Basic Maps             | ✅ Mock display    | ✅ Real maps       | ✅ Mock display | ✅ Real maps       |
| Provider Locations     | ✅ Static list     | ✅ Interactive map | ✅ Static list  | ✅ Interactive map |
| Directions             | ❌                 | ✅                 | ❌              | ✅                 |
| AI Chat                | ✅ Basic responses | ✅ Basic responses | ✅ Advanced AI  | ✅ Advanced AI     |
| Symptom Analysis       | ✅ Rule-based      | ✅ Rule-based      | ✅ AI-powered   | ✅ AI-powered      |
| Health Recommendations | ✅ Generic         | ✅ Generic         | ✅ Personalized | ✅ Personalized    |

## 🛠️ Testing Your Setup

1. **Test Google Maps:**

   - Navigate to "Find Healthcare" page
   - Check if interactive map loads
   - Click on provider markers
   - Try "My Location" button

2. **Test OpenAI Integration:**
   - Go to AI Chat page
   - Ask a health question
   - Check for "Advanced AI" status indicator
   - Verify intelligent responses

## 🔍 Troubleshooting

### Google Maps Issues:

**InvalidKeyMapError (Most Common):**

- ❌ **Invalid API key format**: Must start with `AIzaSy` and be exactly 39 characters
- ❌ **Demo/placeholder key**: Replace demo keys with real ones from Google Cloud Console
- ❌ **Maps JavaScript API not enabled**: Enable it in Google Cloud Console
- ❌ **No billing account**: Google Maps requires billing setup even for free tier
- ❌ **Domain restrictions**: If using restrictions, add your domain (localhost for dev)

**Other Issues:**

- **Map not loading**: Check API key and billing account
- **Markers not showing**: Verify Maps JavaScript API is enabled
- **No directions**: Enable Directions API
- **RefererNotAllowedMapError**: Check domain restrictions in API key settings

### OpenAI Issues:

- **Basic responses only**: Check API key format and billing
- **API errors**: Monitor rate limits and usage
- **Slow responses**: Normal for first requests (cold start)

### General Issues:

- **Environment variables not loading**: Restart development server
- **API key exposed**: Regenerate keys and update environment files
- **CORS errors**: Check API key restrictions

## 📝 Demo Credentials

For testing without real API keys, the app includes demo accounts:

**Patient Account:**

- Email: `demo@healthconnect.ls`
- Password: `demo123`

**Healthcare Provider Account:**

- Email: `doctor@healthconnect.ls`
- Password: `doctor123`

## 🌐 Deployment Considerations

When deploying to production:

1. **Netlify**: Set environment variables in site settings
2. **Vercel**: Add environment variables in project settings
3. **AWS/Azure**: Use their respective secret management services
4. **Docker**: Use docker-compose environment files

## 📞 Support

If you encounter issues:

1. Check the browser console for error messages
2. Verify API keys are correctly formatted
3. Ensure billing is set up for paid APIs
4. Check API quotas and limits
5. Review this guide for troubleshooting steps

## 🎯 Next Steps

Once APIs are configured:

1. Test all features thoroughly
2. Monitor API usage and costs
3. Implement additional security measures for production
4. Consider upgrading to higher API tiers as needed
5. Add monitoring and alerting for API failures

---

**Need Help?** Check the API provider documentation:

- [Google Maps Platform](https://developers.google.com/maps/documentation)
- [OpenAI Platform Documentation](https://platform.openai.com/docs)
