#!/bin/bash

# export CI_APPLICATION_REPOSITORY=${CI_REGISTRY}/${REGISTRY_NAMESPACE}/${RELEASE_NAME}

CHART_TEMPLATE="node-chart"
/bin/rm -fr ./chart-template ./chart
git clone -b dev $CHART
cp -a ./chart-template/${CHART_TEMPLATE} ./chart

helmfile apply
