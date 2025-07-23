/**
 * GraphQL query to get page title
 */
export const GET_TITLE_QUERY = `
  mutation GetTitle($url: String!) {
    goto(url: $url) {
      status
    }

    title: title {
      text
    }
  }
`;
