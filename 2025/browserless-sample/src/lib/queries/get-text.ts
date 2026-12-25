/**
 * GraphQL query to extract text from elements
 */
export const GET_TEXT_QUERY = `
  mutation GetText($url: String!, $selector: String!) {
    goto(url: $url, waitUntil: networkIdle) {
      status
    }

    elements: mapSelector(selector: $selector) {
      text: innerText
    }
  }
`;
