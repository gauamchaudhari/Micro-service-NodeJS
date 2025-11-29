const express = require("express");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../middleware/asyncHandler");
const dotenv = require("dotenv");
const API_URL = require("../constants/url");
dotenv.config();

const getAllProducts = asyncHandler(async (req, res) => {
  try {
    const response = await req.serviceClient.get(
      `${API_URL.PRODUCT_BASE}/api/products`
    );
    if (!response || typeof response.data === "undefined") {
      throw ApiError.internal("Product service returned invalid response");
    }
    res.status(200).json({
      status: "success",
      data: response.data,
    });
  } catch (err) {
    if (err.isAxiosError) {
      const status = err.response.status || 502;
      const message =
        err.response.data?.message ||
        err.response.statusText ||
        "Upstream service error";
      throw new ApiError(status, message);
    } else {
      throw new ApiError(502, "No response from product service");
    }
    throw err;
  }
});

const createProduct = async (req, res) => {
  try {
    const payload = req.body;
    const response = await req.serviceClient.post(
      `${API_URL.PRODUCT_BASE}/api/products`,
      payload
    );
    if (!response || typeof response.data === "undefined") {
      throw ApiError.internal("Product service returned invalid response");
    }
    res.status(201).json({
      status: "success",
      data: response.data,
    });
  } catch (error) {
    if (err.isAxiosError) {
      const status = err.response.status || 502;
      const message =
        err.response.data?.message ||
        err.response.statusText ||
        "Upstream service error";
      throw new ApiError(status, message);
    } else {
      throw new ApiError(502, "No response from product service");
    }
    throw err;
  }
};

const getProductById = async (req, res) => {
  try {
    const productId = req.params.id;
    const response = await req.serviceClient.get(
      `${API_URL.PRODUCT_BASE}/api/products/${productId}`
    );
    if (!response || typeof response.data === "undefined") {
      throw ApiError.internal("Product service returned invalid response");
    }
    res.status(201).json({
      status: "success",
      data: response.data,
    });
  } catch (err) {
    if (err.isAxiosError) {
      const status = err.response.status || 502;
      const message =
        err.response.data?.message ||
        err.response.statusText ||
        "Upstream service error";
      throw new ApiError(status, message);
    } else {
      throw new ApiError(502, "No response from product service");
    }
    throw err;
  }
};

const updateProduct = (req, res) => {
  try {
    const payload = req.body;
    const productId = req.params.id;
  } catch (err) {
    if (err.isAxiosError) {
      const status = err.response.status || 502;
      const message =
        err.response.data?.message ||
        err.response.statusText ||
        "Upstream service error";
      throw new ApiError(status, message);
    } else {
      throw new ApiError(502, "No response from product service");
    }
    throw err;
  }
};

const deleteProduct = (req, res) => {};

module.exports = {
  getAllProducts,
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct,
};
