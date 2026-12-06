export const siteConfig = {
  feedbackUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSeN48KWKp5SJqtHU3B9fTAKpdHSYwaDApe5aKs6sUJKWbW1Pw/viewform',
}

export function getFeedbackUrl(value: string): string | null {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null
  } catch {
    return null
  }
}
