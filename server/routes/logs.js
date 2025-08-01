const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const User = require('../model/User');
const Joi = require('joi');

const router = express.Router();

const surfLogSchema = Joi.object({
  date: Joi.date(),
  spot: Joi.string(),
  notes: Joi.string().allow('')
});

// POST surf log (Create)
router.post('/', verifyToken, async (req, res, next) => {
  try {
    const { error } = surfLogSchema.fork(['date', 'spot'], field => field.required()).validate(req.body);
    if (error) {
      const errObj = new Error(error.details[0].message);
      errObj.status = 400;
      throw errObj;
    }

    const { date, spot, notes } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) {
      const errObj = new Error('User not found');
      errObj.status = 404;
      throw errObj;
    }

    user.surfLogs.push({ date, spot, notes });
    await user.save();

    res.status(201).json({ msg: 'Surf log added', surfLogs: user.surfLogs });
  } catch (err) {
    next(err);
  }
});

// GET surf logs (Read)
router.get('/', verifyToken, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      const errObj = new Error('User not found');
      errObj.status = 404;
      throw errObj;
    }
    res.status(200).json(user.surfLogs);
  } catch (err) {
    next(err);
  }
});

// PUT surf log (Update)
router.put('/:logId', verifyToken, async (req, res, next) => {
  try {
    const { error } = surfLogSchema.validate(req.body);
    if (error) {
      const errObj = new Error(error.details[0].message);
      errObj.status = 400;
      throw errObj;
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      const errObj = new Error('User not found');
      errObj.status = 404;
      throw errObj;
    }

    // Find the surf log to update
    const log = user.surfLogs.id(req.params.logId);
    if (!log) {
      const errObj = new Error('Surf log not found');
      errObj.status = 404;
      throw errObj;
    }

    // Update only fields sent
    if (req.body.date) log.date = req.body.date;
    if (req.body.spot) log.spot = req.body.spot;
    if (req.body.notes !== undefined) log.notes = req.body.notes;

    await user.save();
    res.status(200).json({ msg: 'Surf log updated', log });
  } catch (err) {
    next(err);
  }
});

// DELETE surf log (Delete)
router.delete('/:logId', verifyToken, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      const errObj = new Error('User not found');
      errObj.status = 404;
      throw errObj;
    }

    // Find the surf log
    const log = user.surfLogs.id(req.params.logId);
    if (!log) {
      const errObj = new Error('Surf log not found');
      errObj.status = 404;
      throw errObj;
    }

    // Remove the log
    log.deleteOne();
    await user.save();

    res.status(200).json({ msg: 'Surf log deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
