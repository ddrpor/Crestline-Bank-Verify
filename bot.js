const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const VERIFY_CHANNEL = 'verify';
const WEBSITE_API = 'https://yourcrestlinebankwebsite.com/api/verify';

client.on('ready', () => {
  console.log(`Crestline Bank verification bot online as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  const isVerifyChannel = message.channel.name.includes(VERIFY_CHANNEL);
  if (!isVerifyChannel) return;

  const code = message.content.trim();
  if (!/^\d{6}$/.test(code)) {
    message.reply('Please send your 6 digit Crestline Bank verification code only. You can find this on the website after entering your username.');
    return;
  }

  try {
    const response = await fetch(`${WEBSITE_API}?code=${code}`, {
      method: 'POST'
    });

    if (response.ok) {
      message.reply(`
:CrestlineBankLogo: **Crestline Bank — Account Verified**

Your account has been successfully verified and you now have full access to your Crestline Bank dashboard. Welcome aboard!

If you have any questions please open a support ticket and our team will be happy to help.

— *Crestline Bank Team*
      `);
    } else {
      message.reply(`
:CrestlineBankLogo: **Crestline Bank — Verification Failed**

That code is invalid or has expired. Please head back to the Crestline Bank website and request a new verification code. If you continue to have issues please open a support ticket.

— *Crestline Bank Team*
      `);
    }
  } catch (error) {
    message.reply('Something went wrong on our end. Please try again or open a support ticket and our team will verify you manually.');
  }
});

client.login('YOUR_BOT_TOKEN_HERE');
