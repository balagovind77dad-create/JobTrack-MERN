const router = require('express').Router();
const c = require('../controllers/applicationController');

router.get('/stats', c.stats); // must be before '/:id'
router.route('/').get(c.list).post(c.create);
router.route('/:id').get(c.getOne).put(c.update).delete(c.remove);

module.exports = router;
