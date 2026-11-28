require("dotenv").config();

const{ App } = require("@slack/bolt");
const nodeCron = require("node-cron");
const reviews = true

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

const job = nodeCron.schedule("16 7 * * *", async () => {
    const result = await app.client.chat.postMessage({
        channel: 'C0BJKG6KXM0',
        text: `good morning <@U0AFQHFEXPW> you better do your reviews today or else im sliming you out`
    });
});

const job = nodeCron.schedule("0 23 * * *", async () => {
    if (!reviews) {
        const result = await app.client.chat.postMessage({
            channel: 'C0BJKG6KXM0',
            text: `<@U0AFQHFEXPW> WHY DIDN'T YOU DO YOUR REVIEWS LOCK TF IN`
        });
    } else {
        const result = await app.client.chat.postMessage({
            channel: 'C0BJKG6KXM0',
            text: `good job <@U0AFQHFEXPW> you actually did your reviews for once`
        });
    }
});

(async () => {
    await app.start();
    console.log("bot is running!");
})();