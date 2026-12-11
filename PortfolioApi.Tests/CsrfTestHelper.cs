using System.Net.Http;
using System.Net.Http.Json;

namespace PortfolioApi.Tests
{
    public static class CsrfTestHelper
    {
        public static async Task<HttpResponseMessage> PostAsJsonAsync<T>(
            HttpClient client,
            string url,
            T data)
        {
            var request = new HttpRequestMessage(HttpMethod.Post, url)
            {
                Content = JsonContent.Create(data)
            };

            await AddTokenAsync(client, request);
            return await client.SendAsync(request);
        }

        public static async Task<HttpResponseMessage> PutAsJsonAsync<T>(
            HttpClient client,
            string url,
            T data)
        {
            var request = new HttpRequestMessage(HttpMethod.Put, url)
            {
                Content = JsonContent.Create(data)
            };

            await AddTokenAsync(client, request);
            return await client.SendAsync(request);
        }

        public static async Task<HttpResponseMessage> DeleteAsync(
            HttpClient client,
            string url)
        {
            var request = new HttpRequestMessage(HttpMethod.Delete, url);

            await AddTokenAsync(client, request);
            return await client.SendAsync(request);
        }

        private static async Task AddTokenAsync(
            HttpClient client,
            HttpRequestMessage request)
        {
            var response = await client.GetAsync("/api/Security/csrf");
            response.EnsureSuccessStatusCode();

            var data = await response.Content.ReadFromJsonAsync<CsrfResponse>();

            if (data?.Token == null)
            {
                throw new InvalidOperationException("CSRF-token ontbreekt.");
            }

            request.Headers.Add("X-CSRF-TOKEN", data.Token);
        }

        private class CsrfResponse
        {
            public string? Token { get; set; }
        }
    }
}
