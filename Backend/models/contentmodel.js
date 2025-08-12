const mongoose = require('mongoose');

const founderSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  image: { type: String, required: true },
  bio: { type: String, required: true },
  social: {
    linkedin: String,
    twitter: String
  }
});

const milestoneSchema = new mongoose.Schema({
  year: { type: String, required: true },
  event: { type: String, required: true }
});

const statSchema = new mongoose.Schema({
  value: { type: String, required: true },
  label: { type: String, required: true },
  icon: { type: String, required: true }
});

const featureSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true }
});

const homeSchema = new mongoose.Schema({
  banner1: { type: String, required: true },
  banner2: { type: String, required: true },
  banner3: { type: String, required: true },
  welcomeText: { type: String, required: true }
});

const aboutSchema = new mongoose.Schema({
  image: { type: String, required: true },
  text1: { type: String, required: true },
  text2: { type: String, required: true },
  founders: [founderSchema],
  milestones: [milestoneSchema],
  stats: [statSchema]
});

const servicesSchema = new mongoose.Schema({
  service1: { type: String, required: true },
  service2: { type: String, required: true },
  service3: { type: String, required: true },
  features: [featureSchema]
});

const contentSchema = new mongoose.Schema({
  home: homeSchema,
  about: aboutSchema,
  services: servicesSchema
});

module.exports = mongoose.model('Content', contentSchema);