
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.Configuration;

namespace PortfolioApi.Tests
{
    public class ApiFactory : WebApplicationFactory<Program>
    {
        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            builder.ConfigureAppConfiguration((context, config) =>
            {
                config.AddInMemoryCollection(new Dictionary<string, string?>
                {
                    {
                        "ConnectionStrings:DefaultConnection",
                        "Server=.\\SQLEXPRESS;Database=PortfolioApiTestDb;Trusted_Connection=True;TrustServerCertificate=True;"
                    }
                });
            });
        }
    }
}
