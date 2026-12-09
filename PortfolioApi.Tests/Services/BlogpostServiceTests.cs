using Microsoft.EntityFrameworkCore;
using PortfolioApi.Data;
using PortfolioApi.DTOs;
using PortfolioApi.Models;
using PortfolioApi.Services;

namespace PortfolioApi.Tests.Services;

public class BlogpostServiceTests
{
    private PortfolioDbContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<PortfolioDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;

        return new PortfolioDbContext(options);
    }

    [Fact]
    public async Task GetAllAsync_ReturnsBlogposts()
    {
        using var context = CreateContext();

        context.Blogposts.Add(new Blogpost
        {
            Titel = "Testblog",
            Inhoud = "Testinhoud",
            Publicatiedatum = DateTime.Now
        });

        await context.SaveChangesAsync();

        var service = new BlogpostService(context);

        var result = await service.GetAllAsync();

        Assert.Single(result);
        Assert.Equal("Testblog", result[0].Titel);
    }

    [Fact]
    public async Task CreateAsync_AddsBlogpost()
    {
        using var context = CreateContext();

        var service = new BlogpostService(context);

        var dto = new BlogpostCreateDto
        {
            Titel = "Nieuwe blog",
            Inhoud = "Dit is een nieuwe testblog",
            Publicatiedatum = DateTime.Now
        };

        var result = await service.CreateAsync(dto);

        Assert.True(result.Id > 0);
        Assert.Equal("Nieuwe blog", result.Titel);
        Assert.Single(await context.Blogposts.ToListAsync());
    }

    [Fact]
    public async Task UpdateAsync_UpdatesBlogpost()
    {
        using var context = CreateContext();

        var blogpost = new Blogpost
        {
            Titel = "Oude titel",
            Inhoud = "Oude inhoud",
            Publicatiedatum = DateTime.Now
        };

        context.Blogposts.Add(blogpost);
        await context.SaveChangesAsync();

        var service = new BlogpostService(context);

        var dto = new BlogpostUpdateDto
        {
            Titel = "Nieuwe titel",
            Inhoud = "Nieuwe inhoud",
            Publicatiedatum = DateTime.Now
        };

        var result = await service.UpdateAsync(blogpost.Id, dto);

        Assert.True(result);
        Assert.Equal("Nieuwe titel", blogpost.Titel);
        Assert.Equal("Nieuwe inhoud", blogpost.Inhoud);
    }

    [Fact]
    public async Task DeleteAsync_DeletesBlogpost()
    {
        using var context = CreateContext();

        var blogpost = new Blogpost
        {
            Titel = "Te verwijderen",
            Inhoud = "Testinhoud",
            Publicatiedatum = DateTime.Now
        };

        context.Blogposts.Add(blogpost);
        await context.SaveChangesAsync();

        var service = new BlogpostService(context);

        var result = await service.DeleteAsync(blogpost.Id);

        Assert.True(result);
        Assert.Empty(await context.Blogposts.ToListAsync());
    }

    [Fact]
    public async Task DeleteAsync_ReturnsFalseForUnknownId()
    {
        using var context = CreateContext();

        var service = new BlogpostService(context);

        var result = await service.DeleteAsync(999);

        Assert.False(result);
    }
}