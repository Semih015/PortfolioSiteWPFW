using System.Net;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;

namespace PortfolioApi.Tests
{
    public class AuthTests : IClassFixture<ApiFactory>
    {
        private readonly HttpClient _client;
        private readonly ApiFactory _factory;

        public AuthTests(ApiFactory factory)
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
        public async Task Register_CreatesUserWithGastRole()
        {
            var email = $"register{Guid.NewGuid()}@test.nl";

            var response = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Auth/register",
                new
                {
                    email,
                    password = "Test123!"
                }
            );

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);

            // Controleren of de gebruiker de rol Gast heeft gekregen
            using var scope = _factory.Services.CreateScope();

            var userManager = scope.ServiceProvider
                .GetRequiredService<UserManager<IdentityUser>>();

            var user = await userManager.FindByEmailAsync(email);

            Assert.NotNull(user);

            var roles = await userManager.GetRolesAsync(user);

            Assert.Contains("Gast", roles);
        }

        [Fact]
        public async Task Login_WithCorrectCredentials_ReturnsSuccess()
        {
            // Testgebruiker aanmaken
            using var scope = _factory.Services.CreateScope();

            var userManager = scope.ServiceProvider
                .GetRequiredService<UserManager<IdentityUser>>();

            var email = $"login{Guid.NewGuid()}@test.nl";
            var password = "Test123!";

            var user = new IdentityUser
            {
                UserName = email,
                Email = email,
                EmailConfirmed = true
            };

            var createResult = await userManager.CreateAsync(user, password);

            Assert.True(createResult.Succeeded);

            // Inloggen via de HTTP-route
            var response = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Auth/login",
                new
                {
                    email,
                    password
                }
            );

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        }

        [Fact]
        public async Task Login_WithWrongPassword_ReturnsUnauthorized()
        {
            using var scope = _factory.Services.CreateScope();

            var userManager = scope.ServiceProvider
                .GetRequiredService<UserManager<IdentityUser>>();

            var email = $"wrongpassword{Guid.NewGuid()}@test.nl";
            var password = "Test123!";

            var user = new IdentityUser
            {
                UserName = email,
                Email = email,
                EmailConfirmed = true
            };

            var createResult = await userManager.CreateAsync(user, password);

            Assert.True(createResult.Succeeded);

            // Inloggen met een verkeerd wachtwoord
            var response = await CsrfTestHelper.PostAsJsonAsync(
                _client,
                "/api/Auth/login",
                new
                {
                    email,
                    password = "Verkeerd123!"
                }
            );

            Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
        }
    }
}
