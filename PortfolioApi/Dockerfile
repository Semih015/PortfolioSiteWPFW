
#Backend bouwen
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build

WORKDIR /src

COPY PortfolioApi.csproj ./
RUN dotnet restore PortfolioApi.csproj

COPY . .
RUN dotnet publish PortfolioApi.csproj -c Release -o /app/publish --no-restore

#Backend uitvoeren
FROM mcr.microsoft.com/dotnet/aspnet:10.0

WORKDIR /app

COPY --from=build /app/publish .

ENV ASPNETCORE_URLS=http://+:8080

EXPOSE 8080

ENTRYPOINT ["dotnet", "PortfolioApi.dll"]
