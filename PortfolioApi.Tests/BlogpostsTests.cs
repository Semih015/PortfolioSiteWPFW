using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;
using PortfolioApi.DTOs;

namespace PortfolioApi.Tests
{
    public class BlogpostsTests : IClassFixture<ApiFactory>
    {
        private readonly HttpClient _client;
        private readonly ApiFactory _factory;

        public BlogpostsTests(ApiFactory factory)
        {
            _factory = factory;
            _client = factory.CreateClient(
                new WebApplicationFactoryClientOptions
                {
                    BaseAddress = new Uri("https://localhost")
                }
            );
        }

        [Fact]
        public async Task GetBlogposts_ReturnsSuccessStatusCode()
        {
            var response = await _client.GetAsync("/api/Blogposts");

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        }

        [Fact]
        public async Task GetBlogpostById_ReturnsBlogpost()
        {
            await LoginAsEditorAsync();

            var postResponse = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Blogposts",
                new
                {
                    titel = "GET testblog",
                    inhoud = "Blogpost ophalen via ID",
                    datum = DateTime.Now
                });

            Assert.Equal(HttpStatusCode.Created, postResponse.StatusCode);

            var location = postResponse.Headers.Location;
            Assert.NotNull(location);

            var blogpostId = int.Parse(location.Segments.Last());

            var response = await _client.GetAsync(
                $"/api/Blogposts/{blogpostId}"
            );

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);

            var blogpost = await response.Content
                .ReadFromJsonAsync<BlogpostReadDto>();

            Assert.NotNull(blogpost);
            Assert.Equal("GET testblog", blogpost.Titel);
        }

        [Fact]
        public async Task PostBlogpost_WithoutLogin_ReturnsUnauthorized()
        {
            var response = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Blogposts",
                new
                {
                    titel = "Testblog",
                    inhoud = "Dit is een testblog",
                    datum = DateTime.Now
                });

            Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
        }

        [Fact]
        public async Task PostBlogpost_WithEditorRole_ReturnsCreated()
        {
            await LoginAsEditorAsync();

            var response = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Blogposts",
                new
                {
                    titel = "Editor testblog",
                    inhoud = "Aangemaakt door een Editor",
                    datum = DateTime.Now
                });

            Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        }

        [Fact]
        public async Task PutBlogpost_WithEditorRole_UpdatesBlogpost()
        {
            await LoginAsEditorAsync();

            var postResponse = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Blogposts",
                new
                {
                    titel = "Oude blogpost",
                    inhoud = "Oude inhoud",
                    datum = DateTime.Now
                });

            Assert.Equal(HttpStatusCode.Created, postResponse.StatusCode);

            var location = postResponse.Headers.Location;
            Assert.NotNull(location);

            var blogpostId = int.Parse(location.Segments.Last());

            var putResponse = await CsrfTestHelper.PutAsJsonAsync(
                _client,
                $"/api/Blogposts/{blogpostId}",
                new
                {
                    titel = "Nieuwe blogpost",
                    inhoud = "Nieuwe inhoud",
                    datum = DateTime.Now
                });

            Assert.Equal(HttpStatusCode.NoContent, putResponse.StatusCode);

            var getResponse = await _client.GetAsync(
                $"/api/Blogposts/{blogpostId}"
            );

            Assert.Equal(HttpStatusCode.OK, getResponse.StatusCode);

            var blogpost = await getResponse.Content
                .ReadFromJsonAsync<BlogpostReadDto>();

            Assert.NotNull(blogpost);
            Assert.Equal("Nieuwe blogpost", blogpost.Titel);
        }

        [Fact]
        public async Task DeleteBlogpost_WithEditorRole_DeletesBlogpost()
        {
            await LoginAsEditorAsync();

            var postResponse = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Blogposts",
                new
                {
                    titel = "Blogpost om te verwijderen",
                    inhoud = "Deze blogpost wordt verwijderd",
                    datum = DateTime.Now
                });

            Assert.Equal(HttpStatusCode.Created, postResponse.StatusCode);

            var location = postResponse.Headers.Location;
            Assert.NotNull(location);

            var blogpostId = int.Parse(location.Segments.Last());

            var deleteResponse = await CsrfTestHelper.DeleteAsync(
                _client,
                $"/api/Blogposts/{blogpostId}"
            );

            Assert.Equal(HttpStatusCode.NoContent, deleteResponse.StatusCode);

            var getResponse = await _client.GetAsync(
                $"/api/Blogposts/{blogpostId}"
            );

            Assert.Equal(HttpStatusCode.NotFound, getResponse.StatusCode);
        }

        [Fact]
        public async Task DeleteBlogpost_WithUnknownId_ReturnsNotFound()
        {
            await LoginAsEditorAsync();

            var response = await CsrfTestHelper.DeleteAsync(
                _client,
                "/api/Blogposts/999999"
            );

            Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
        }

        private async Task LoginAsEditorAsync()
        {
            using var scope = _factory.Services.CreateScope();

            var userManager = scope.ServiceProvider
                .GetRequiredService<UserManager<IdentityUser>>();

            var email = $"blogeditor{Guid.NewGuid()}@test.nl";
            var password = "Test123!";

            var user = new IdentityUser
            {
                UserName = email,
                Email = email,
                EmailConfirmed = true
            };

            var createResult = await userManager.CreateAsync(user, password);
            Assert.True(createResult.Succeeded);

            var roleResult = await userManager.AddToRoleAsync(user, "Editor");
            Assert.True(roleResult.Succeeded);

            var loginResponse = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Auth/login",
                new
                {
                    email,
                    password
                });

            Assert.True(
                loginResponse.IsSuccessStatusCode,
                $"Login mislukt: {await loginResponse.Content.ReadAsStringAsync()}"
            );
        }
    }
}
