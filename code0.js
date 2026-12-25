gdjs.Untitled_32sceneCode = {};
gdjs.Untitled_32sceneCode.localVariables = [];
gdjs.Untitled_32sceneCode.idToCallbackMap = new Map();
gdjs.Untitled_32sceneCode.GDpalptionObjects1= [];
gdjs.Untitled_32sceneCode.GDpalptionObjects2= [];
gdjs.Untitled_32sceneCode.GDamboObjects1= [];
gdjs.Untitled_32sceneCode.GDamboObjects2= [];
gdjs.Untitled_32sceneCode.GDBlueButtonObjects1= [];
gdjs.Untitled_32sceneCode.GDBlueButtonObjects2= [];
gdjs.Untitled_32sceneCode.GDbabyObjects1= [];
gdjs.Untitled_32sceneCode.GDbabyObjects2= [];
gdjs.Untitled_32sceneCode.GDFloatingOutButtonDarkBlueObjects1= [];
gdjs.Untitled_32sceneCode.GDFloatingOutButtonDarkBlueObjects2= [];


gdjs.Untitled_32sceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("BlueButton"), gdjs.Untitled_32sceneCode.GDBlueButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDBlueButtonObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDBlueButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDBlueButtonObjects1[k] = gdjs.Untitled_32sceneCode.GDBlueButtonObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDBlueButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.multiplayer.openLobbiesWindow(runtimeScene);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("palption"), gdjs.Untitled_32sceneCode.GDpalptionObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDpalptionObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDpalptionObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDpalptionObjects1[k] = gdjs.Untitled_32sceneCode.GDpalptionObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDpalptionObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDpalptionObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDpalptionObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDpalptionObjects1[i].setAnimationFrame(1);
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "4b72a4293491700181737103138e32c0760f0e55b8bcbc44e05964794b6de482_Raven 1.aac", 1, false, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ambo"), gdjs.Untitled_32sceneCode.GDamboObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDamboObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDamboObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDamboObjects1[k] = gdjs.Untitled_32sceneCode.GDamboObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDamboObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDamboObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDamboObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDamboObjects1[i].setAnimationFrame(1);
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "71a48e7f4465059bbce02c79ab039ab4a78d15e451e3a9fdaba0c6b361aca469_Run_02.wav", 2, false, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Untitled_32sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32sceneCode.GDpalptionObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDpalptionObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDamboObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDamboObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDBlueButtonObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDBlueButtonObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDbabyObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDbabyObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDFloatingOutButtonDarkBlueObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDFloatingOutButtonDarkBlueObjects2.length = 0;

gdjs.Untitled_32sceneCode.eventsList0(runtimeScene);
gdjs.Untitled_32sceneCode.GDpalptionObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDpalptionObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDamboObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDamboObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDBlueButtonObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDBlueButtonObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDbabyObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDbabyObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDFloatingOutButtonDarkBlueObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDFloatingOutButtonDarkBlueObjects2.length = 0;


return;

}

gdjs['Untitled_32sceneCode'] = gdjs.Untitled_32sceneCode;
