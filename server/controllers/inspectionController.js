const InspectionRequest = require('../models/InspectionRequest');
const InspectionReport = require('../models/InspectionReport');
const Vehicle = require('../models/Vehicle');
const healthScore = require('../utils/healthScore');
const { sendNotification } = require('../utils/sendNotification');

/**
 * @desc    Seller requests inspection for their vehicle
 * @route   POST /api/inspection/request/:vehicleId
 * @access  Private (seller)
 */
const requestInspection = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findById(req.params.vehicleId);
    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }
    if (vehicle.sellerId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    if (vehicle.isInspected) {
      return res.status(400).json({ success: false, message: 'Vehicle already inspected' });
    }
    if (vehicle.inspectionRequested) {
      return res.status(400).json({ success: false, message: 'Inspection already requested' });
    }

    const request = await InspectionRequest.create({
      vehicleId: req.params.vehicleId,
      sellerId: req.user.id,
      notes: req.body.notes,
      scheduledDate: req.body.scheduledDate
    });

    vehicle.inspectionRequested = true;
    await vehicle.save();

    console.log(`[AutoTrust] Inspection requested for: ${vehicle.title}`);

    res.status(201).json({ success: true, data: request });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get pending inspection requests
 * @route   GET /api/inspection/pending
 * @access  Private (inspector)
 */
const getPendingRequests = async (req, res, next) => {
  try {
    const requests = await InspectionRequest.find({ status: 'pending' })
      .populate('vehicleId')
      .populate('sellerId', 'name phone email')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: requests.length, data: requests });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Inspector accepts an inspection request
 * @route   PUT /api/inspection/accept/:requestId
 * @access  Private (inspector)
 */
const acceptRequest = async (req, res, next) => {
  try {
    const request = await InspectionRequest.findById(req.params.requestId);
    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }
    if (request.status !== 'pending') {
      return res.status(400).json({ success: false, message: 'Request is no longer pending' });
    }

    request.status = 'accepted';
    request.inspectorId = req.user.id;
    await request.save();

    // Notify seller
    await sendNotification({
      userId: request.sellerId,
      type: 'inspection_request',
      title: 'Inspection Accepted',
      message: `Inspector ${req.user.name} has accepted your inspection request`,
      link: `/seller/dashboard`
    });

    console.log(`[AutoTrust] Inspection accepted by ${req.user.name}`);

    res.json({ success: true, data: request });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Inspector rejects an inspection request
 * @route   PUT /api/inspection/reject/:requestId
 * @access  Private (inspector)
 */
const rejectRequest = async (req, res, next) => {
  try {
    const request = await InspectionRequest.findById(req.params.requestId);
    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    request.status = 'rejected';
    await request.save();

    res.json({ success: true, data: request });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Inspector submits inspection report
 * @route   POST /api/inspection/report/:vehicleId
 * @access  Private (inspector)
 */
const submitReport = async (req, res, next) => {
  try {
    const {
      engineCondition, exteriorCondition, interiorCondition,
      tyresCondition, electricalsCondition,
      accidentHistory, floodDamage, remarks, requestId
    } = req.body;

    // Calculate health score
    const { overallScore, riskLevel, estimatedRepairCost } = healthScore({
      engineCondition: parseInt(engineCondition),
      exteriorCondition: parseInt(exteriorCondition),
      interiorCondition: parseInt(interiorCondition),
      tyresCondition: parseInt(tyresCondition),
      electricalsCondition: parseInt(electricalsCondition) || 8,
      accidentHistory: accidentHistory === true || accidentHistory === 'true',
      floodDamage: floodDamage === true || floodDamage === 'true'
    });

    const images = req.files ? req.files.map(f => f.path.replace(/\\/g, '/')) : [];

    const report = await InspectionReport.create({
      vehicleId: req.params.vehicleId,
      inspectorId: req.user.id,
      requestId,
      engineCondition: parseInt(engineCondition),
      exteriorCondition: parseInt(exteriorCondition),
      interiorCondition: parseInt(interiorCondition),
      tyresCondition: parseInt(tyresCondition),
      electricalsCondition: parseInt(electricalsCondition) || 8,
      accidentHistory: accidentHistory === true || accidentHistory === 'true',
      floodDamage: floodDamage === true || floodDamage === 'true',
      overallScore,
      riskLevel,
      estimatedRepairCost,
      remarks,
      images
    });

    // Update vehicle
    const vehicle = await Vehicle.findByIdAndUpdate(req.params.vehicleId, {
      isInspected: true,
      inspectionReport: report._id
    }, { new: true });

    // Update inspection request if provided
    if (requestId) {
      await InspectionRequest.findByIdAndUpdate(requestId, { status: 'completed' });
    }

    // Notify seller
    if (vehicle) {
      await sendNotification({
        userId: vehicle.sellerId,
        type: 'inspection_done',
        title: 'Inspection Complete',
        message: `Inspection for ${vehicle.title} is complete. Score: ${overallScore}/10`,
        link: `/vehicles/${vehicle._id}`
      });
    }

    console.log(`[AutoTrust] Inspection report submitted for vehicle ${req.params.vehicleId}`);

    res.status(201).json({ success: true, data: report });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get inspection report for a vehicle
 * @route   GET /api/inspection/report/:vehicleId
 * @access  Private
 */
const getReport = async (req, res, next) => {
  try {
    const report = await InspectionReport.findOne({ vehicleId: req.params.vehicleId })
      .populate('inspectorId', 'name avatar');

    if (!report) {
      return res.status(404).json({ success: false, message: 'Inspection report not found' });
    }

    res.json({ success: true, data: report });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  requestInspection, getPendingRequests, acceptRequest,
  rejectRequest, submitReport, getReport
};
