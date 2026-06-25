using Microsoft.AspNetCore.SignalR;

namespace GapShap_API.Hubs
{
    public class ChatHub:Hub
    {
        public override async Task OnConnectedAsync()
        {
            Console.WriteLine($"Connected:{Context.ConnectionId}");
            await base.OnConnectedAsync();
        }

        public async Task SendMessage(string sender,string receiver,string message)
        {
            await Clients.All.SendAsync(
                "Receive Message",
                sender,
                receiver,
                message
            );

            // ye abhi sbko message broadcat kr dega, ye bhi rehega pr esa bnao ki kisi ek user ko sirf bhej ske
        }

        //public async Task SendMessage(string userId,string message)
        //{
        //    await Clients.User(userId)
        //            .SendAsync("ReceiveMessage", message);
        //}

    }
}
