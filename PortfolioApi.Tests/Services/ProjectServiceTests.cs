
using Microsoft.EntityFrameworkCore;
using PortfolioApi.Data;
using PortfolioApi.DTOs;
using PortfolioApi.Models;
using PortfolioApi.Services;

namespace PortfolioApi.Tests.Services;

public class ProjectServiceTests
{
    private PortfolioDbContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<PortfolioDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;

        return new PortfolioDbContext(options);
    }

    [Fact]
    public async Task GetAllAsync_ReturnsProjects()
    {
        using var context = CreateContext();

        context.Projects.Add(new Project
        {
            Titel = "Testproject",
            Beschrijving = "Testbeschrijving",
            Categorie = "Web",
            Datum = DateTime.Now
        });

        await context.SaveChangesAsync();

        var service = new ProjectService(context);

        var result = await service.GetAllAsync();

        Assert.Single(result);
        Assert.Equal("Testproject", result[0].Titel);
    }

    [Fact]
    public async Task CreateAsync_AddsProject()
    {
        using var context = CreateContext();
        var service = new ProjectService(context);

        var dto = new ProjectCreateDto
        {
            Titel = "Nieuw project",
            Beschrijving = "Een nieuw testproject",
            Categorie = "Web",
            Datum = DateTime.Now
        };

        var result = await service.CreateAsync(dto);

        Assert.True(result.Id > 0);
        Assert.Equal("Nieuw project", result.Titel);
        Assert.Single(await context.Projects.ToListAsync());
    }

    [Fact]
    public async Task UpdateAsync_UpdatesProject()
    {
        using var context = CreateContext();

        var project = new Project
        {
            Titel = "Oude titel",
            Beschrijving = "Oude beschrijving",
            Categorie = "Web",
            Datum = DateTime.Now
        };

        context.Projects.Add(project);
        await context.SaveChangesAsync();

        var service = new ProjectService(context);

        var dto = new ProjectUpdateDto
        {
            Titel = "Nieuwe titel",
            Beschrijving = "Nieuwe beschrijving",
            Categorie = "Software",
            Datum = DateTime.Now
        };

        var result = await service.UpdateAsync(project.Id, dto);

        Assert.True(result);
        Assert.Equal("Nieuwe titel", project.Titel);
        Assert.Equal("Nieuwe beschrijving", project.Beschrijving);
    }

    [Fact]
    public async Task DeleteAsync_DeletesProject()
    {
        using var context = CreateContext();

        var project = new Project
        {
            Titel = "Te verwijderen",
            Beschrijving = "Test",
            Categorie = "Web",
            Datum = DateTime.Now
        };

        context.Projects.Add(project);
        await context.SaveChangesAsync();

        var service = new ProjectService(context);

        var result = await service.DeleteAsync(project.Id);

        Assert.True(result);
        Assert.Empty(await context.Projects.ToListAsync());
    }

    [Fact]
    public async Task DeleteAsync_ReturnsFalseForUnknownId()
    {
        using var context = CreateContext();
        var service = new ProjectService(context);

        var result = await service.DeleteAsync(999);

        Assert.False(result);
    }
}
