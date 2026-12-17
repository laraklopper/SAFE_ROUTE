// travelUtil.js (server-side)
// Keep in sync with client/src/util/travelUtil.js
const TRIP_STATUS = ['PENDING', 'DONE', 'PLANNED']

const TRAVEL_MODES = ['PUBLIC', 'PRIVATE']

const PUBLIC_TRANSPORT = ['E-HAILING SERVICE', 'MINI BUS', 'BUS']
const PRIVATE_TRANSPORT = ['PRIVATE CAR', 'RENTAL CAR']

module.exports = { TRIP_STATUS, TRAVEL_MODES, PUBLIC_TRANSPORT, PRIVATE_TRANSPORT }
