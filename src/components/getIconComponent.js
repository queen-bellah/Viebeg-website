import React from 'react';
import { BsGlobeEuropeAfrica, BsBoxSeamFill } from 'react-icons/bs';
import { FaBoxes, FaHospital, FaClinicMedical } from 'react-icons/fa';
import { PiWarehouseFill } from 'react-icons/pi';
import { LiaCoinsSolid } from 'react-icons/lia';
import { FiCheckSquare } from 'react-icons/fi';

const getIconComponent = (iconName, className = 'text-gray-900', style = { transform: 'scale(3)' }) => {
  switch (iconName) {
    case 'BsGlobeEuropeAfrica':
      return <BsGlobeEuropeAfrica className="text-gray-900" style={{ transform: 'scale(3)' }} />;
    case 'BsBoxSeamFill':
      return <BsBoxSeamFill className="text-gray-900" style={{ transform: 'scale(3)' }} />;
    case 'FaBoxes':
      return <FaBoxes className="text-gray-900" style={{ transform: 'scale(3)' }} />;
    case 'FaHospital':
      return <FaHospital className="text-gray-900" style={{ transform: 'scale(3)' }} />;
    case 'PiWarehouseFill':
      return <PiWarehouseFill className="text-gray-900" style={{ transform: 'scale(3)' }} />;
    case 'FaClinicMedical':
      return <FaClinicMedical className="text-gray-900" style={{ transform: 'scale(3)' }} />;
    case 'LiaCoinsSolid':
      return <LiaCoinsSolid className="text-gray-900" style={{ transform: 'scale(3)' }} />;
    case 'FiCheckSquare':
      return <FiCheckSquare className="text-gray-900" style={{ transform: 'scale(3)' }} />;
    default:
      return null;
  }
};

export default getIconComponent;
