require("dotenv").config();

const{ App } = require("@slack/bolt");

const app = new App({
    token: process.env.botuseroauth,
    appToken: process.env.enasocket,
    socketMode: true
});

app.command("/shout-at-dhruv", async({command, client, ack, respond}) => {
    const start = Date.now();
    await ack();
    const latency = Date.now() - start;
    await client.chat.postMessage({
        channel: 'C0BJKG6KXM0',
        text: `<@U0AFQHFEXPW> lock tf in (from <@${command.user_id}>)`
    });
});

app.event('member_joined_channel', async ({event, client, logger})  => {
    const myChannel = 'C0BJKG6KXM0'
    if (myChannel == event.channel) {
    try {
        const result = await client.chat.postMessage({
            channel: 'C0BJKG6KXM0',
            text: `hi <@${event.user}>! welcome to dhruv's personal channel (<@U0AFQHFEXPW> come say hi)`
        });
        logger.info(result);
    } catch (error) {
        logger.error(error);
    }
}
});


(async () => {
    await app.start();
    console.log("bot is running!");
})();