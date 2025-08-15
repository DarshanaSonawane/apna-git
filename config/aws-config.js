// azureBlob.js
const { BlobServiceClient } = require("@azure/storage-blob");

const AZURE_STORAGE_CONNECTION_STRING = process.env.AZURE_STORAGE_CONNECTION_STRING; 
const CONTAINER_NAME = "commits"; // like S3 bucket, in Azure it's called "container"

if (!AZURE_STORAGE_CONNECTION_STRING) {
  throw new Error("Azure Storage connection string not found in environment variables.");
}

// Create Blob Service Client
const blobServiceClient = BlobServiceClient.fromConnectionString(AZURE_STORAGE_CONNECTION_STRING);

// Get container client
const containerClient = blobServiceClient.getContainerClient(CONTAINER_NAME);

module.exports = { blobServiceClient, containerClient };
