import { kafka } from './admin.js'

async function consumerRun() {
    const consumer = kafka.consumer({ groupId: 'my-group' })
    await consumer.connect();
    console.log('Consumer connected to Kafka cluster');
    await consumer.subscribe({ topics: ['rider-updates'], fromBeginning: true })
    await consumer.run({
        eachMessage: async ({ topic, partition, message, heartbeat, pause }) => {
            console.log(`Topic is `, topic, `partition`, partition, `messages are`, message.value.toString());
        }
    })
}

consumerRun();