require("dotenv").config();

const{ App } = require("@slack/bolt");

// nodeCron is used for the time-specific pings
const nodeCron = require("node-cron");
const reviews = true

const app = new App({
    token: process.env.botuseroauth,
    appToken: process.env.enasocket,
    socketMode: true
});

// shouts at me whenever someone runs the command, pings both me and the person that sent out the shout
app.command("/shout-at-dhruv", async({command, client, ack, respond}) => { 
    const start = Date.now();
    await ack();
    const latency = Date.now() - start;
    // postMessage is used instead of respond, so everyone sees the shout rather than just the person that ran the command
    await client.chat.postMessage({
        channel: 'C0BJKG6KXM0',
        text: `<@U0AFQHFEXPW> lock tf in (from <@${command.user_id}>)`
    });
});

// pings me whenever someone joins the channel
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

// pings me in the morning at 7:16 Central time
const job = nodeCron.schedule("16 7 * * *", async () => {
    const result = await app.client.chat.postMessage({
        channel: 'C0BJKG6KXM0',
        text: `good morning <@U0AFQHFEXPW> you better do your reviews today or else im sliming you out`
    });
});

// pings me based on the reviews constant. it's declared at the top of this file, and i change it to true when i've actually done my reviews for the day. 
const job2 = nodeCron.schedule("0 23 * * *", async () => {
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