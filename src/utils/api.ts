interface FetchWithTimeoutOptions extends RequestInit {
  timeout?: number
}

export const fetchWithTimeout = (url: string, options: FetchWithTimeoutOptions = {}): Promise<Response> => {
  const { timeout = 8000, ...fetchOptions } = options

  return new Promise((resolve, reject) => {
    // Set up timeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => {
      controller.abort()
      reject(new Error("Request timed out"))
    }, timeout)

    fetch(url, {
      ...fetchOptions,
      signal: controller.signal,
    })
      .then((response) => {
        clearTimeout(timeoutId)
        resolve(response)
      })
      .catch((error) => {
        clearTimeout(timeoutId)
        reject(error)
      })
  })
}
