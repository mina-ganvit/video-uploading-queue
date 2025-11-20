const Ok = async (res, msg, data) => {
  res.send({ code: 200, status: true, message: msg, data: data });
};
const BadRequest = async (res, msg) => {
  res.send({ code: 400, status: false, message: msg });
};
const UnHandleError = async (res, error) => {
  console.log(error);

  res.send({ code: 400, status: false, message: error?.message });
};
const Unauthorized = async (res, error) => {
  res.send({ code: 401, message: error });
};

module.exports = {
  Ok,
  BadRequest,
  UnHandleError,
  Unauthorized,
};
