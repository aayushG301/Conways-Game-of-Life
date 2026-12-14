const applyRules = (isAlive:boolean, neighbours:number): boolean => {
    if(!isAlive && neighbours === 3) {
        return true;
    }
    if(isAlive && (neighbours === 2 || neighbours === 3)) {
        return true;
    }
    return false;
};

export default applyRules;