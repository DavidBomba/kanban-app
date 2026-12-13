const nextPosition = async (Model, filter) => {
    const last = await Model.findOne(filter).sort('-position')
    return last ? last.position + 1 : 0
}

module.exports = { nextPosition }