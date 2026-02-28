import { kafka } from './admin.js'
import { producerRun } from './producer.js'
//always admin created topic and infra setup, producer and consumer only produce and consume messages
async function main() {
    const admin = kafka.admin()
    await admin.connect()
    console.log('Connected to Kafka cluster')
    await admin.createTopics({
        topics: [{
            topic: 'rider-updates',
            numPartitions: 2
        }]
    })
    console.log('Topic "rider-updates" created successfully')
    await admin.disconnect()
    console.log('Disconnected from Kafka cluster')
}

main().catch(console.error)
producerRun();