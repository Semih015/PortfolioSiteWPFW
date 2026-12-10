# Portfolio Website

## Beschrijving

Dit project is een persoonlijke portfoliosite met een React-frontend en een ASP.NET Core Web API als backend.

Op de website kunnen bezoekers mijn projecten en blogposts bekijken. Gebruikers kunnen zich registreren en inloggen. Afhankelijk van hun rol kunnen ze projecten en blogposts toevoegen, aanpassen en verwijderen.

De gegevens worden opgeslagen in een SQL Server-database.

## Gebruikte technieken

### Frontend
- React
- JavaScript
- Vite
- React Router
- CSS

### Backend
- C#
- ASP.NET Core Web API (.NET 10)
- ASP.NET Core Identity
- Entity Framework Core
- SQL Server Express
- xUnit
- Swagger

## Projectstructuur

Het project bestaat uit drie belangrijke onderdelen:

- `PortfolioApi`: de ASP.NET Core Web API.
- `PortfolioApi.Tests`: het aparte xUnit-testproject.
- `portfolio-frontend`: de React-frontend.

De backend bevat daarnaast de volgende onderdelen:

- **Controllers:** verwerken HTTP-verzoeken.
- **Services:** bevatten de CRUD-logica.
- **Data:** bevat de databasecontext en het aanmaken van rollen.
- **Models:** bevatten de database-entiteiten.
- **DTOs:** bepalen welke gegevens worden ontvangen en teruggestuurd.
- **Migrations:** bevatten de wijzigingen aan de database.
- **Tests:** bevatten de automatische tests.

De frontend bevat onder andere:

- **Components:** herbruikbare onderdelen, zoals de navigatiebalk.
- **Pages:** de verschillende pagina's van de website.
- **Services:** verzorgen de communicatie met de API.
- **Context:** beheert de ingelogde gebruiker en diens rollen.

## Functionaliteiten

### Projecten en blogposts

Voor projecten en blogposts zijn de volgende bewerkingen beschikbaar:

- GET: gegevens ophalen.
- POST: gegevens toevoegen.
- PUT: gegevens aanpassen.
- DELETE: gegevens verwijderen.

Bezoekers kunnen projecten en blogposts bekijken via overzichts- en detailpagina's.

Editors en Admins kunnen projecten en blogposts beheren via de React-website.

### Gebruikers en rollen

ASP.NET Core Identity wordt gebruikt voor gebruikersbeheer.

Er zijn drie rollen:

- **Gast:** kan projecten en blogposts bekijken.
- **Editor:** kan projecten en blogposts bekijken, toevoegen, aanpassen en verwijderen.
- **Admin:** heeft dezelfde API-rechten als Editor.

Nieuwe gebruikers krijgen bij registratie automatisch de rol Gast.

Gebruikers kunnen inloggen en uitloggen via de website. Na het vernieuwen van de pagina controleert de frontend via de API of de gebruiker nog ingelogd is en welke rollen deze heeft.

## Samenwerking tussen React, API en database

De React-frontend communiceert met de ASP.NET Core Web API via HTTP-verzoeken.

Wanneer een bezoeker bijvoorbeeld de projectenpagina opent, gebeurt het volgende:

1. React vraagt de projecten op bij de API via een GET-verzoek.
2. De ProjectsController ontvangt het verzoek.
3. De service haalt de gegevens op uit de database.
4. De API stuurt de gegevens terug naar React.
5. React toont de projecten op de website.

Bij het toevoegen, aanpassen of verwijderen van gegevens verloopt dit op een vergelijkbare manier. De API controleert daarbij of de gebruiker de juiste rechten heeft.

## Beveiliging en toegangsrechten

De GET-routes zijn voor iedereen toegankelijk.

Voor de POST-, PUT- en DELETE-routes moet de gebruiker ingelogd zijn en de rol Editor of Admin hebben.

De frontend verbergt beheerknoppen voor gebruikers zonder de juiste rol. De backend controleert daarnaast zelf of de gebruiker toestemming heeft. De frontend is dus niet verantwoordelijk voor de daadwerkelijke beveiliging.

De API gebruikt de volgende HTTP-statuscodes:

- **200 OK:** het verzoek is geslaagd.
- **201 Created:** een nieuw item is aangemaakt.
- **204 No Content:** het item is aangepast of verwijderd.
- **400 Bad Request:** de invoer is ongeldig.
- **401 Unauthorized:** de gebruiker is niet ingelogd.
- **403 Forbidden:** de gebruiker is ingelogd, maar heeft niet de juiste rol.
- **404 Not Found:** het gevraagde item bestaat niet.

### Authenticatiecookie

Na een succesvolle login maakt ASP.NET Core Identity een authenticatiecookie aan.

De frontend gebruikt deze cookie bij verzoeken aan de API. De cookie wordt door de browser beheerd en is ingesteld als HttpOnly, zodat JavaScript de inhoud niet rechtstreeks kan uitlezen.

In de lokale ontwikkelomgeving gebruikt Vite een proxy om API-verzoeken door te sturen naar de backend.

Bij een productieomgeving moet HTTPS worden gebruikt. Daarnaast moet passende CSRF-bescherming worden ingericht voor verzoeken die gegevens wijzigen.

## Databaseconfiguratie

De applicatie gebruikt SQL Server Express met Entity Framework Core.

De connection string wordt uit `appsettings.json` gelezen onder de naam `DefaultConnection`.

De standaard database heet `PortfolioDb`.

### Database aanmaken of bijwerken

1. Open de map `PortfolioApi` in de terminal.
2. Voer `dotnet ef database update` uit.

Hiermee worden alle bestaande migraties toegepast, inclusief de tabellen voor ASP.NET Core Identity.

Bij het starten van de API worden de rollen Gast, Editor en Admin automatisch aangemaakt als deze nog niet bestaan.

## Applicatie starten

Om de volledige applicatie lokaal te starten, zijn twee terminals nodig.

### 1. Backend starten

1. Open de hoofdmap van het project in de terminal.
2. Ga naar de backend:

   `cd PortfolioApi`

3. Herstel de benodigde packages:

   `dotnet restore`

4. Start de API:

   `dotnet run`

De API draait lokaal op:

`http://localhost:5011`

Swagger is beschikbaar op:

`http://localhost:5011/swagger`

### 2. Frontend starten

1. Open een tweede terminal.
2. Ga naar de frontend:

   `cd portfolio-frontend`

3. Installeer de benodigde packages:

   `npm install`

4. Start de React-website:

   `npm run dev`

De frontend is beschikbaar op:

`http://localhost:5173`

De frontend gebruikt de Vite-proxy om verzoeken naar `/api` door te sturen naar de backend.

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

De tests controleren onder andere:

- Registratie en het automatisch toekennen van de rol Gast.
- Inloggen met de juiste gegevens.
- Inloggen met een verkeerd wachtwoord.
- Alle CRUD-routes voor projecten en blogposts.
- Toegang zonder in te loggen.
- Toegang met de rol Gast.
- Schrijfacties met de rollen Editor en Admin.
- Het daadwerkelijk aanpassen en verwijderen van gegevens.
- De werking van de ProjectService en BlogpostService.

Voer vanuit de hoofdmap van het project het volgende commando uit:

`dotnet test`

De laatste uitgevoerde test bevatte **29 geslaagde tests**.

## Frontend build uitvoeren

Om te controleren of de React-frontend succesvol gebouwd kan worden:

1. Open een terminal.
2. Ga naar de map `portfolio-frontend`.
3. Voer het volgende commando uit:

   `npm run build`

Hiermee wordt gecontroleerd of de frontend zonder buildfouten gebouwd kan worden.
