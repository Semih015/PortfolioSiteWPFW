# Portfolio Website 

## Beschrijving
Dit project is een persoonlijke portfoliosite met een ASP.NET Core Web API als backend. De API maakt het mogelijk om projecten en blogposts te beheren.

## Gebruikte technieken
- C#
- ASP.NET Core Web API (.NET 10)
- ASP.NET Core Identity
- Entity Framework Core
- SQL Server Express
- xUnit
- Swagger

## API-architectuur
De API gebruikt een controller-based architectuur.

De code is verdeeld in verschillende onderdelen:

- **Controllers:** verwerken HTTP-verzoeken.
- **Services:** bevatten de CRUD-logica.
- **Data:** bevat de databasecontext en het aanmaken van rollen.
- **Models:** bevatten de database-entiteiten.
- **DTOs:** bepalen welke gegevens worden ontvangen en teruggestuurd.
- **Tests:** bevatten de automatische API-tests.

## Functionaliteiten

### Projecten en blogposts
Voor projecten en blogposts zijn de volgende bewerkingen beschikbaar:

- GET: gegevens ophalen.
- POST: gegevens toevoegen.
- PUT: gegevens aanpassen.
- DELETE: gegevens verwijderen.

### Gebruikers en rollen
ASP.NET Core Identity wordt gebruikt voor gebruikersbeheer.

Er zijn drie rollen:

- **Gast:** kan gegevens bekijken, maar niet aanpassen.
- **Editor:** kan projecten en blogposts bekijken, toevoegen, aanpassen en verwijderen.
- **Admin:** heeft dezelfde API-rechten als Editor.

Nieuwe gebruikers krijgen bij registratie automatisch de rol Gast.

Gebruikers kunnen inloggen via de login-route. Bij een succesvolle login wordt een authenticatiecookie aangemaakt.

## Beveiliging en toegangsrechten

De GET-routes zijn voor iedereen toegankelijk.

Voor de POST-, PUT- en DELETE-routes moet de gebruiker ingelogd zijn en de rol Editor of Admin hebben.

De API gebruikt de volgende HTTP-statuscodes:

- **200 OK:** het verzoek is geslaagd.
- **201 Created:** een nieuw item is aangemaakt.
- **204 No Content:** het item is aangepast of verwijderd.
- **400 Bad Request:** de invoer is ongeldig.
- **401 Unauthorized:** de gebruiker is niet ingelogd.
- **403 Forbidden:** de gebruiker is ingelogd, maar heeft niet de juiste rol.
- **404 Not Found:** het gevraagde item bestaat niet.

## Databaseconfiguratie

De applicatie gebruikt SQL Server Express met Entity Framework Core. De connection string wordt uit appsettings.json gelezen onder de naam DefaultConnection.

De standaard database heet PortfolioDb.

### Database aanmaken of bijwerken

1. Open de map `PortfolioApi` in de terminal.
2. Voer `dotnet ef database update` uit.

Hiermee worden alle bestaande migraties toegepast, inclusief de tabellen voor ASP.NET Core Identity.

Bij het starten van de API worden de rollen Gast, Editor en Admin automatisch aangemaakt als deze nog niet bestaan.

## Applicatie starten

1. Open de map `PortfolioApi` in de terminal.
2. Voer `dotnet restore` uit.
3. Voer `dotnet run` uit.
4. Open de Swagger-URL die in de terminal verschijnt en voeg `/swagger` toe.

## Gebruikers aanmaken en rollen instellen

### Gast-gebruiker
Een gewone gebruiker kan worden aangemaakt via:

`POST /api/Auth/register`

Vul een e-mailadres en wachtwoord in. De gebruiker krijgt automatisch de rol Gast.

### Editor- en Admin-gebruikers
Editor- en Admin-gebruikers worden lokaal handmatig ingesteld via SQL Server Management Studio (SSMS).

1. Start de API zodat de rollen Gast, Editor en Admin worden aangemaakt.
2. Registreer een gebruiker via de registratie-route.
3. Open de database `PortfolioDb` in SSMS.
4. Zoek de gebruiker op in de tabel `AspNetUsers`.
5. Zoek de gewenste rol op in `AspNetRoles`.
6. Voeg de gebruiker en de gewenste rol toe aan `AspNetUserRoles`.
7. Log opnieuw in om de gewijzigde rol te gebruiken.

Dit gebeurt lokaal. Nieuwe gebruikers kunnen zichzelf niet registreren als Editor of Admin.

## Automatische tests uitvoeren

Voor de automatische tests is een apart xUnit-testproject aangemaakt:

`PortfolioApi.Tests`

De tests gebruiken HTTP-verzoeken om de API-routes te controleren. Er wordt een aparte testdatabase gebruikt met de naam `PortfolioApiTestDb`, zodat de normale database niet wordt gebruikt voor testgegevens.

Voer vanuit de hoofdmap van de solution het volgende commando uit:

`dotnet test`

De tests controleren onder andere:

- Registratie en het automatisch toekennen van de rol Gast.
- Inloggen met de juiste gegevens.
- Inloggen met een verkeerd wachtwoord.
- Alle tien CRUD-routes voor projecten en blogposts.
- Toegang zonder in te loggen.
- Toegang met de rol Gast.
- Schrijfacties met de rollen Editor en Admin.
- Het daadwerkelijk aanpassen en verwijderen van gegevens.

De laatste uitgevoerde test bevatte 19 geslaagde tests.

## Projectstructuur

- `PortfolioApi`: de ASP.NET Core Web API.
- `PortfolioApi.Tests`: het aparte xUnit-testproject.
- `Controllers`: de API-controllers.
- `Data`: de databasecontext en Identity-seeder.
- `DTOs`: de Data Transfer Objects.
- `Models`: de database-entiteiten.
- `Services`: de services en interfaces.
- `Migrations`: de Entity Framework Core-migraties.
