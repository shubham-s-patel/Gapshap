using System;
using System.Collections.Generic;
using System.Text;

namespace GapShap.Domain.Entities
{
	public class ChatMessageSent
	{
		public string MessageId { get; init; }
		public string SenderId { get; init; } = string.Empty;
		public string Content { get; init; } = string.Empty;
		public DateTime Timestamp { get; init; }
	}
}
