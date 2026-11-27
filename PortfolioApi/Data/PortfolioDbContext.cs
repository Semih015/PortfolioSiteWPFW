
using Microsoft.EntityFrameworkCore;
using PortfolioApi.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;

namespace PortfolioApi.Data;

public class PortfolioDbContext : IdentityDbContext
{
    public PortfolioDbContext(DbContextOptions<PortfolioDbContext> options)
        : base(options)
    {
    }

    public DbSet<Project> Projects { get; set; }

    public DbSet<Blogpost> Blogposts { get; set; }
}
