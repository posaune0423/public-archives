import { BROWSERLESS_API_URL } from "../utils/constants.ts";
import { GET_SCREENSHOT_QUERY, GET_TEXT_QUERY, GET_TITLE_QUERY } from "./queries/index.ts";

/**
 * Simple Browserless Client using GraphQL
 * @see https://docs.browserless.io/
 */

interface GraphQLQuery {
  query: string;
  variables?: Record<string, unknown>;
}

interface GraphQLResponse<T = unknown> {
  data: T;
  errors?: Array<{ message: string }>;
}

export class SimpleBrowserlessClient {
  private apiKey: string;
  private endpoint: string;

  constructor(apiKey: string, endpoint = BROWSERLESS_API_URL) {
    this.apiKey = apiKey;
    this.endpoint = endpoint;
  }

  /**
   * Execute GraphQL query
   */
  private async executeQuery<T>(query: GraphQLQuery): Promise<T> {
    const url = new URL(this.endpoint);
    url.searchParams.set("token", this.apiKey);

    const response = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(query),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const result = (await response.json()) as GraphQLResponse<T>;

    if (result.errors && result.errors.length > 0) {
      throw new Error(`GraphQL Error: ${result.errors[0]?.message}`);
    }

    return result.data;
  }

  /**
   * Get page title
   */
  async getPageTitle(url: string): Promise<string> {
    const result = await this.executeQuery<{ title: { text: string } }>({
      query: GET_TITLE_QUERY,
      variables: { url },
    });

    return result.title.text;
  }

  /**
   * Get element text
   */
  async getElementText(url: string, selector: string): Promise<string[]> {
    const result = await this.executeQuery<{ elements: Array<{ text: string }> }>({
      query: GET_TEXT_QUERY,
      variables: { url, selector },
    });

    return result.elements.map((el) => el.text);
  }

  /**
   * Take a screenshot
   */
  async getScreenshot(url: string): Promise<string> {
    const result = await this.executeQuery<{ screenshot: { base64: string } }>({
      query: GET_SCREENSHOT_QUERY,
      variables: { url },
    });

    return result.screenshot.base64;
  }

  /**
   * Simple health check
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${this.endpoint.replace("/chromium/bql", "/pressure")}?token=${this.apiKey}`);
      return response.ok;
    } catch {
      return false;
    }
  }
}
