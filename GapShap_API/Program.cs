using GapShap.Domain.Entities;
using GapShap_API.Consumer;
using GapShap_API.Hubs;
using MassTransit;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();

const string angularCors = "AllowAngularDevClient";
builder.Services.AddCors(options =>
{
	options.AddPolicy(angularCors, policy =>
	{
		// REMOVED THE TRAILING SLASH
		policy.WithOrigins("http://localhost:4200")
			  .AllowAnyHeader()
			  .AllowAnyMethod()
			  .AllowCredentials();
	});
});

builder.Services.AddSignalR();

builder.Services.AddMassTransit(x =>
{
	x.AddConsumer<ChatMessageConsumer>();
	x.UsingRabbitMq((context, cgf) =>
	{
		cgf.Host("localhost", "/", h =>
		{
			h.Username("guest");
			h.Password("guest");
		});

		cgf.ConfigureEndpoints(context);
	});
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
	app.MapOpenApi();
}

app.UseHttpsRedirection();

// CRITICAL FIX: The CORS middleware MUST be injected into the pipeline here.
app.UseCors(angularCors);

app.MapHub<ChatHub>("/chatHub").RequireCors(angularCors);

app.MapPost("/api/chat", async (ChatMessageSent msg, IPublishEndpoint publishEndPoint) =>
{
	await publishEndPoint.Publish(msg);
	return Results.Accepted();
});

app.Run();

internal record WeatherForecast(DateOnly Date, int TemperatureC, string? Summary)
{
	public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);
}