export function TopicFunction({ operations }) {
    const topicDetails = getTopics(operations);
    let functions = '';

    topicDetails.forEach((t) => {
        functions += `def send${t.name}(self, id):
            topic = "${t.topic}"
            self.client.publish(topic, id)\n`
    });

    return functions;
}



function getTopics(operations){
    let topicDetails = [];

    operations.forEach(operation => {
        const channels = operation.channels().all();
        if (!channels.length) return;

        const channel = channels[0];
        const operationId = operation.operationId() || operation.id();

        topicDetails.push({
            name: operationId.charAt(0).toUpperCase() + operationId.slice(1),
            topic: channel.address()
        });
    });

    return topicDetails;
}