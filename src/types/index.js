import PropTypes from "prop-types";

export const UserPropType = PropTypes.shape({
  fullName: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  phone: PropTypes.string.isRequired,
  company: PropTypes.string,
  isAgency: PropTypes.bool.isRequired,
  profileImage: PropTypes.string,
});
