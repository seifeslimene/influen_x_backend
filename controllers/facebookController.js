const FB = require('fb');
const asyncHandler = require('express-async-handler');

// Set up the Facebook Graph API SDK
FB.options({
  appId: process.env.FB_APP_ID,
  appSecret: process.env.FB_APP_SECRET,
  version: 'v16.0',
});

// Function to get the number of likes on a Facebook page
const getPageLikes = asyncHandler(async (req, res) => {
  const accessToken = process.env.FB_PAGE_ACCESS_TOKEN;
  const pageId = req.query.pageId || process.env.FB_PAGE_ID;

  if (!accessToken || !pageId) {
    res.status(400);
    throw new Error('Missing FB_PAGE_ACCESS_TOKEN or FB_PAGE_ID');
  }

  try {
    const response = await FB.api(`/${pageId}`, 'GET', {
      fields: 'fan_count',
      access_token: accessToken,
    });

    return res.status(200).json({
      pageId,
      likes: response.fan_count ?? 0,
    });
  } catch (error) {
    console.error('Facebook likes request failed:', error.message || error);
    return res.status(502).json({
      message: 'Unable to fetch Facebook page likes',
    });
  }
});

module.exports = {
  getPageLikes,
};
