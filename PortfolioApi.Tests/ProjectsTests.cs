using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;
using PortfolioApi.DTOs;

namespace PortfolioApi.Tests
{
    public class ProjectsTests : IClassFixture<ApiFactory>
    {
        private readonly HttpClient _client;
        private readonly ApiFactory _factory;

        public ProjectsTests(ApiFactory factory)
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
        public async Task GetProjects_ReturnsSuccessStatusCode()
        {
            var response = await _client.GetAsync("/api/Projects");

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        }

        [Fact]
        public async Task GetProjectById_ReturnsProject()
        {
            await LoginAsEditorAsync();

            var postResponse = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Projects",
                new
                {
                    titel = "GET testproject",
                    beschrijving = "Project ophalen via ID",
                    categorie = "Test",
                    datum = DateTime.Now,
                    gitHubUrl = "https://github.com/test"
                });

            Assert.Equal(HttpStatusCode.Created, postResponse.StatusCode);

            var location = postResponse.Headers.Location;
            Assert.NotNull(location);

            var projectId = int.Parse(location.Segments.Last());

            var response = await _client.GetAsync($"/api/Projects/{projectId}");

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);

            var project = await response.Content.ReadFromJsonAsync<ProjectReadDto>();

            Assert.NotNull(project);
            Assert.Equal("GET testproject", project.Titel);
        }

        [Fact]
        public async Task PostProject_WithoutLogin_ReturnsUnauthorized()
        {
            var response = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Projects",
                new
                {
                    titel = "Testproject",
                    beschrijving = "Dit is een testproject",
                    categorie = "Test",
                    datum = DateTime.Now,
                    gitHubUrl = "https://github.com/test"
                });

            Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
        }

        [Fact]
        public async Task PostProject_WithGastRole_ReturnsForbidden()
        {
            using var scope = _factory.Services.CreateScope();

            var userManager = scope.ServiceProvider
                .GetRequiredService<UserManager<IdentityUser>>();

            var email = $"gast{Guid.NewGuid()}@test.nl";
            var password = "Test123!";

            var user = new IdentityUser
            {
                UserName = email,
                Email = email,
                EmailConfirmed = true
            };

            var createResult = await userManager.CreateAsync(user, password);
            Assert.True(createResult.Succeeded);

            var roleResult = await userManager.AddToRoleAsync(user, "Gast");
            Assert.True(roleResult.Succeeded);

            var loginResponse = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Auth/login",
                new
                {
                    email,
                    password
                });

            Assert.Equal(HttpStatusCode.OK, loginResponse.StatusCode);

            var response = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Projects",
                new
                {
                    titel = "Gast testproject",
                    beschrijving = "Een Gast mag dit niet aanmaken",
                    categorie = "Test",
                    datum = DateTime.Now,
                    gitHubUrl = "https://github.com/test"
                });

            Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
        }

        [Fact]
        public async Task PostProject_WithEditorRole_ReturnsCreated()
        {
            await LoginAsEditorAsync();

            var response = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Projects",
                new
                {
                    titel = "Editor testproject",
                    beschrijving = "Aangemaakt door een Editor",
                    categorie = "Test",
                    datum = DateTime.Now,
                    gitHubUrl = "https://github.com/test"
                });

            Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        }

        [Fact]
        public async Task PostProject_WithAdminRole_ReturnsCreated()
        {
            await LoginAsAdminAsync();

            var response = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Projects",
                new
                {
                    titel = "Admin testproject",
                    beschrijving = "Aangemaakt door een Admin",
                    categorie = "Test",
                    datum = DateTime.Now,
                    gitHubUrl = "https://github.com/test"
                });

            Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        }

        [Fact]
        public async Task PutProject_WithEditorRole_UpdatesProject()
        {
            await LoginAsEditorAsync();

            var postResponse = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Projects",
                new
                {
                    titel = "Oud project",
                    beschrijving = "Oude beschrijving",
                    categorie = "Test",
                    datum = DateTime.Now,
                    gitHubUrl = "https://github.com/test"
                });

            Assert.Equal(HttpStatusCode.Created, postResponse.StatusCode);

            var location = postResponse.Headers.Location;
            Assert.NotNull(location);

            var projectId = int.Parse(location.Segments.Last());

            var putResponse = await CsrfTestHelper.PutAsJsonAsync(
                _client,
                $"/api/Projects/{projectId}",
                new
                {
                    titel = "Nieuw project",
                    beschrijving = "Nieuwe beschrijving",
                    categorie = "Aangepast",
                    datum = DateTime.Now,
                    gitHubUrl = "https://github.com/nieuw"
                });

            Assert.Equal(HttpStatusCode.NoContent, putResponse.StatusCode);

            var getResponse = await _client.GetAsync($"/api/Projects/{projectId}");

            Assert.Equal(HttpStatusCode.OK, getResponse.StatusCode);

            var project = await getResponse.Content.ReadFromJsonAsync<ProjectReadDto>();

            Assert.NotNull(project);
            Assert.Equal("Nieuw project", project.Titel);
        }

        [Fact]
        public async Task DeleteProject_WithEditorRole_DeletesProject()
        {
            await LoginAsEditorAsync();

            var postResponse = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Projects",
                new
                {
                    titel = "Project om te verwijderen",
                    beschrijving = "Dit project wordt verwijderd",
                    categorie = "Test",
                    datum = DateTime.Now,
                    gitHubUrl = "https://github.com/test"
                });

            Assert.Equal(HttpStatusCode.Created, postResponse.StatusCode);

            var location = postResponse.Headers.Location;
            Assert.NotNull(location);

            var projectId = int.Parse(location.Segments.Last());

            var deleteResponse = await CsrfTestHelper.DeleteAsync(
                _client,
                $"/api/Projects/{projectId}"
            );

            Assert.Equal(HttpStatusCode.NoContent, deleteResponse.StatusCode);

            var getResponse = await _client.GetAsync(
                $"/api/Projects/{projectId}"
            );

            Assert.Equal(HttpStatusCode.NotFound, getResponse.StatusCode);
        }

        [Fact]
        public async Task DeleteProject_WithUnknownId_ReturnsNotFound()
        {
            await LoginAsEditorAsync();

            var response = await CsrfTestHelper.DeleteAsync(
                _client,
                "/api/Projects/999999"
            );

            Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
        }

        private async Task LoginAsEditorAsync()
        {
            using var scope = _factory.Services.CreateScope();

            var userManager = scope.ServiceProvider
                .GetRequiredService<UserManager<IdentityUser>>();

            var email = $"editor{Guid.NewGuid()}@test.nl";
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

        private async Task LoginAsAdminAsync()
        {
            using var scope = _factory.Services.CreateScope();

            var userManager = scope.ServiceProvider
                .GetRequiredService<UserManager<IdentityUser>>();

            var email = $"admin{Guid.NewGuid()}@test.nl";
            var password = "Test123!";

            var user = new IdentityUser
            {
                UserName = email,
                Email = email,
                EmailConfirmed = true
            };

            var createResult = await userManager.CreateAsync(user, password);
            Assert.True(createResult.Succeeded);

            var roleResult = await userManager.AddToRoleAsync(user, "Admin");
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
