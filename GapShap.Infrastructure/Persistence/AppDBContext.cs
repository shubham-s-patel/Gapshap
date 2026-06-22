using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Text;

namespace GapShap.Infrastructure.Persistence
{
	internal class AppDBContext: DbContext
	{
		public AppDBContext(DbContextOptions options):base(options) { }

	}
}
