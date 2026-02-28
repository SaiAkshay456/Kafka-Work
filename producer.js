import { kafka } from './admin.js'

const producer = kafka.producer();

export async function producerRun() {
    await producer.connect();
    console.log('Producer connected to Kafka cluster');
    await producer.send({
        topic: 'rider-updates',
        messages: [{
            partition: 0,
            key: "rider-location",
            value: JSON.stringify({ name: "akshay", location: "south" })
        }]
    })
    await producer.disconnect();
    console.log("producer disconnected")
}

producerRun();