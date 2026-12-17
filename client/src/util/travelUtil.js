export const TRIP_STATUS = ['PENDING', 'DONE', 'PLANNED']

export const TRAVEL_METHOD = ['PUBLIC', 'PRIVATE']

export const PUBLIC_TRANSPORT = ['E-HAILING SERVICE', 'MINI BUS', 'BUS']
export const PRIVATE_TRANSPORT = ['PRIVATE CAR', 'RENTAL CAR']

export const TRIP_BODY = {
    // username: ''
    date: '',
    tripRoute:{
        origin: '',
        destination: '',
    },
    method: '',//enum : TRAVEL_METHOD ['PUBLIC', 'PRIVATE']
    public: '',
    private: '',
    cost: '',
    status: '',//enum TRIP_STATUS ['PENDING', 'DONE', 'PLANNED']
    time: '',
    distance: '',
    safetyDetails: '',
    incident: false,//BOOLEAN
}