require("dotenv").config();

const{ App } = require("@slack/bolt");

const app = new App({
    token: process.env.botuseroauth,
    appToken: process.env.enasocket,
    socketMode: true
});

app.command("/shout-at-dhruv", async({command, ack, respond}) => {
    const start = Date.now();
    await ack();
    const latency = Date.now() - start;
    await respond({text: `<@U0AFQHFEXPW> lock tf in (from <@${command.user_id}>)`})
});

app.event('channel_joined', async ({event, client, logger})  => {
    const start = Date.now();
    const latency = Date.now() - start;
    await respond({text: `hi <@${event.user_id}>)! welcome to dhruv's personal channel (<@U0AFQHFEXPW> come say hi)`});
});

(async () => {
    await app.start();
    console.log("bot is running!");
})();