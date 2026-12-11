
# Portfolio Website

## Beschrijving

Dit project is een persoonlijke portfoliosite met een React-frontend en een ASP.NET Core Web API als backend.

Op de website kunnen bezoekers mijn projecten en blogposts bekijken. Gebruikers kunnen zich registreren en inloggen. Afhankelijk van hun rol kunnen ze projecten en blogposts toevoegen, aanpassen en verwijderen.

De gegevens worden opgeslagen in een SQL Server-database. Voor de lokale ontwikkelomgeving wordt SQL Server in Docker gebruikt. De online applicatie gebruikt Azure SQL Database.

## Gebruikte technieken

### Frontend
- React
- JavaScript
- Vite
- React Router
- CSS
- Nginx
- Docker

### Backend
- C#
- ASP.NET Core Web API (.NET 10)
- ASP.NET Core Identity
- Entity Framework Core
- SQL Server
- xUnit
- Swagger
- Docker

### Deployment en infrastructuur
- Docker Compose
- Azure Container Apps
- Azure Container Registry
- Azure SQL Database
- GitHub Actions
- GitHub Actions CI/CD
- HTTPS

## Projectstructuur

Het project bestaat uit drie belangrijke onderdelen:

- `PortfolioApi`: de ASP.NET Core Web API.
- `PortfolioApi.Tests`: het aparte xUnit-testproject.
- `portfolio-frontend`: de React-frontend.

Daarnaast bevat het project configuratiebestanden voor Docker en de automatische deployment:

- `compose.yaml`: start de frontend, backend en database lokaal.
- `PortfolioApi/Dockerfile`: bouwt de backend als Docker-image.
- `portfolio-frontend/Dockerfile`: bouwt de frontend als Docker-image.
- `.github/workflows/ci-cd.yml`: bevat de GitHub Actions-workflow voor tests, builds en deployment.
- `portfolio-frontend/nginx.local.conf`: Nginx-configuratie voor lokaal gebruik.
- `portfolio-frontend/nginx.azure.conf`: Nginx-configuratie voor Azure.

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

De cookie gebruikt daarnaast SameSite=Lax en SecurePolicy=Always. Hierdoor wordt de cookie alleen via een beveiligde HTTPS-verbinding verstuurd.

### CSRF-bescherming

Voor verzoeken die gegevens wijzigen, wordt CSRF-bescherming gebruikt.

De frontend vraagt eerst een antiforgery-token op bij de API. Dit token wordt vervolgens meegestuurd in de `X-CSRF-TOKEN`-header bij POST-, PUT- en DELETE-verzoeken.

De backend controleert het token voordat een wijziging wordt uitgevoerd. Hierdoor worden ongewenste verzoeken vanaf andere websites tegengegaan.

## Databaseconfiguratie

De applicatie gebruikt SQL Server met Entity Framework Core.

Er zijn twee databaseomgevingen:

- **Lokaal:** SQL Server draait als Docker-container.
- **Online:** de applicatie gebruikt Azure SQL Database.

De connection string wordt via configuratie ingelezen onder de naam `DefaultConnection`.

De standaarddatabasenaam is `PortfolioDb`.

Gevoelige gegevens, zoals databasewachtwoorden en connection strings, worden niet in de GitHub-repository opgeslagen. Hiervoor worden lokale omgevingsvariabelen en Azure secrets gebruikt.

### Database aanmaken of bijwerken

De database wordt beheerd met Entity Framework Core Migrations.

De migraties kunnen worden toegepast met:

`dotnet ef database update --project PortfolioApi`

Hiermee worden de bestaande migraties toegepast, inclusief de tabellen voor ASP.NET Core Identity.

Bij het starten van de API worden de rollen Gast, Editor en Admin automatisch aangemaakt als deze nog niet bestaan.

## Applicatie lokaal starten met Docker Compose

De applicatie kan lokaal worden gestart met Docker Compose. Hiermee worden de frontend, backend en database gezamenlijk gestart.

### Benodigdheden

- Docker Desktop
- Git

### Omgevingsvariabelen instellen

Maak in de hoofdmap een bestand `.env` aan op basis van `.env.example`.

Vul hierin een eigen sterk wachtwoord in voor SQL Server. Het `.env`-bestand bevat lokale configuratie en wordt niet naar GitHub gepusht.

### Applicatie starten

Open een terminal in de hoofdmap van het project en voer uit:

`docker compose up --build -d`

Docker Compose bouwt de benodigde images en start de drie containers:

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5011
- **SQL Server:** localhost op poort 1433

De API communiceert met de database via het interne Docker-netwerk.

### Applicatie stoppen

Voer uit:

`docker compose down`

Hiermee worden de containers gestopt en verwijderd. De databasegegevens blijven behouden.

### Databasepersistentie

Voor SQL Server wordt een named Docker volume gebruikt met de naam `sqlserver_data`.

Dit volume bewaart de databasegegevens onafhankelijk van de containers. Wanneer de containers worden verwijderd en opnieuw worden aangemaakt, blijven bestaande gegevens beschikbaar.

Gebruik daarom `docker compose down` en niet `docker compose down -v` wanneer de gegevens behouden moeten blijven.

## Online deployment met Azure

De applicatie is online beschikbaar via Azure Container Apps.

Website:

https://portfolio-frontend.salmonwave-c72fbc1a.francecentral.azurecontainerapps.io

De online infrastructuur bestaat uit:

- **Azure Container Apps:** draait de frontend en backend.
- **Azure Container Registry:** bewaart de Docker-images.
- **Azure SQL Database:** slaat projecten, blogposts en gebruikersgegevens op.
- **HTTPS:** beveiligt het verkeer naar de website.

De frontend communiceert via Nginx met de backend API. De backend maakt verbinding met Azure SQL Database.

De databaseverbinding en andere gevoelige instellingen worden via Azure secrets beschikbaar gesteld aan de backend.

## Automatische deployment met GitHub Actions

Voor het testen en deployen wordt GitHub Actions gebruikt.

Wanneer er een wijziging naar de `main`-branch wordt gepusht, wordt automatisch de workflow gestart.

De workflow voert de volgende stappen uit:

1. De backend wordt gebouwd.
2. De automatische backendtests worden uitgevoerd.
3. De React-frontend wordt gebouwd.
4. Docker-images voor de frontend en backend worden gebouwd.
5. De Docker-images worden naar Azure Container Registry gepusht.
6. De Azure Container Apps worden bijgewerkt met de nieuwe images.

De deployment wordt alleen uitgevoerd wanneer de tests en frontend-build succesvol zijn.

Het testproject wordt niet als applicatie gedeployed. Het wordt alleen gebruikt om te controleren of de backend correct werkt.

Voor de authenticatie tussen GitHub Actions en Azure wordt OpenID Connect gebruikt. Hierdoor hoeven geen Azure-wachtwoorden in de repository te worden opgeslagen.

## Gebruikers aanmaken en rollen instellen

### Gast-gebruiker

Een gewone gebruiker kan worden aangemaakt via:

`POST /api/Auth/register`

Vul een e-mailadres en wachtwoord in. De gebruiker krijgt automatisch de rol Gast.

### Editor- en Admin-gebruikers

Editor- en Admin-gebruikers worden handmatig ingesteld door een beheerder via SQL Server Management Studio (SSMS).

Voor de online omgeving kan SSMS verbinding maken met Azure SQL Database.

1. Registreer een gebruiker via de registratiepagina.
2. Open de juiste database in SSMS.
3. Zoek de gebruiker op in de tabel `AspNetUsers`.
4. Zoek de gewenste rol op in `AspNetRoles`.
5. Voeg de gebruiker en de gewenste rol toe aan `AspNetUserRoles`.
6. Log opnieuw in om de gewijzigde rol te gebruiken.

Dit gebeurt handmatig. Nieuwe gebruikers kunnen zichzelf niet registreren als Editor of Admin.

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
- De CSRF-bescherming bij verzoeken die gegevens wijzigen.

Voer vanuit de hoofdmap van het project het volgende commando uit:

`dotnet test PortfolioApi.Tests/PortfolioApi.Tests.csproj`

De laatste uitgevoerde test bevatte **29 geslaagde tests**.

De tests gebruiken een aparte testdatabase, zodat de normale databasegegevens niet worden aangepast.

## Frontend build uitvoeren

Om te controleren of de React-frontend succesvol gebouwd kan worden:

1. Open een terminal.
2. Ga naar de map `portfolio-frontend`.
3. Voer het volgende commando uit:

`npm run build`

Hiermee wordt gecontroleerd of de frontend zonder buildfouten gebouwd kan worden.
