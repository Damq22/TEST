class IndexController {
    getSample(req, res) {
        const sampleData = { message: "This is a sample response" };
        res.json(sampleData);
    }
}

export default IndexController;