using GapShap.Domain.Entities;
using GapShap_API.Hubs;
using MassTransit;
using Microsoft.AspNetCore.SignalR;


namespace GapShap_API.Consumer
{
	public class ChatMessageConsumer: IConsumer<ChatMessageSent>
	{
		private readonly IHubContext<ChatHub> hubContext;

		public ChatMessageConsumer(IHubContext<ChatHub> _hubContext)
		{
			hubContext = _hubContext;
		}

		public async Task Consume(ConsumeContext<ChatMessageSent> context)
		{
			await hubContext.Clients.All.SendAsync("RecieveMessage", context.Message);
		}
	}
}
