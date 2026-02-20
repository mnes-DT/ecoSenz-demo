    export interface Room {
  key: string;
  name: string;
  type: string;
  room: string;
  enabled: boolean;
  temperature?: number;
  brightness?: number;
  icon: string;
}

export const rooms: Room[] = [
  { key: 'ac_jb_main',   name: 'HVAC Panel', room:"Main Electrical",type: 'Climate',  "enabled": true,"temperature": 70,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$ac_jb_main-min.jpg" },
  { key: 'Ac_outdoor_1', name: 'Condenser Unit 1', type: 'Climate' , room:"Utility", "enabled": true,"temperature": 70,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$outdoor_1-min.jpg"},
  { key: 'Ac_outdoor_2', name: 'Condenser Unit 2', type: 'Climate', room:"Utility", "enabled": true,"temperature": 70,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$outdoor_2-min.jpg" },
  { key: 'conference_room', name: 'Conference Room', type: 'Meeting Spaces' ,room:"Conference Room","enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$conference_room-min.jpg"},
  { key: 'controls_people_bay', name: 'Engineering Department', type: 'Climate' ,room:"Work Area", "enabled": true,"temperature": 70,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$controls_people_bay-min.jpg"},
  { key: 'lights_jb', name: 'Office Lighting', type: 'Lighting', room:"Main Electrical",brightness: 75,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$lights_jb-min.jpg" },
  { key: 'mep_people_bay', name: 'MEP Department',room:"Work Area", type: 'Climate', "temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$mep_people_bay-min.jpg" },
  { key: 'reception_ac', name: 'Lobby HVAC', room:"Lobby & Entry",type: 'Climate', "temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$reception_ac-min.jpg" },
  { key: 'pantry_2', name: 'Breakroom',room:"Breakroom", type: 'Equipment' ,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$pantry_2-min.jpg"},
  { key: 'sales_people_bay', name: 'Sales Department', room:"Work Area",type: 'Climate', "temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$sales_people_bay-min.jpg" },
  { key: 'server_room_ac_1', name: 'Server Room - Primary HVAC',room:"IT", type: 'Climate', "temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$server_room_ac_1-min.jpg" },
  { key: 'server_room_ac_2', name: 'Server Room - Redundant HVAC',room:"IT", type: 'Climate' , "temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$server_room_ac_2-min.jpg"},
  { key: 'scm_people_bay', name: 'Supply Chain Department', type: 'Climate' , room:"Work Area","temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$scm_people_bay-min.jpg"},
  { key: 'under_stairs', name: 'Service Area', type: 'Climate',room:"Lobby & Entry", "temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$under_stairs-min.jpg" },
  { key: 'ups_jb', name: 'Computers (UPS backup system)', type: 'Climate' , room:"Main Electrical","temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$ups_jb-min.jpg"},
];
