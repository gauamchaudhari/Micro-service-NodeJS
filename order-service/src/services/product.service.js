const axios = require("axios");

module.exports = {
  async getProduct(productId, token) {
    try {
      const response = await axios.get(
        `${process.env.GATEWAY_URL}/products/${productId}`,
        { headers: { Authorization: token } }
      );
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      });
    }
  },
  async reduceStock(productId, quantity, token) {
    const url = `${process.env.GATEWAY_URL}/products/${productId}/reduce`;
    const resp = await axios.post(
      url,
      { quantity },
      { headers: { Authorization: token } }
    );
    return resp.data;
  },
};
