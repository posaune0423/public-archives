/**
 * GraphQL query to take screenshot
 */
export const GET_SCREENSHOT_QUERY = `
  mutation GetScreenshot($url: String!) {
    goto(url: $url, waitUntil: networkIdle) {
      status
    }

    screenshot: screenshot(
      fullPage: false
      quality: 80
      type: "jpeg"
    ) {
      base64
    }
  }
`;
