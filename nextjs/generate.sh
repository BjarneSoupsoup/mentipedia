#!/bin/bash

./node_modules/.bin/grpc_tools_node_protoc \
    --js_out=import_style=commonjs,binary:./src/lib/grpc/stubs  \
    --grpc_out=grpc_js:./src/lib/grpc/stubs  \
    --plugin=protoc_gen_grpc=./node_modules/.bin/grpc_tools_node_protoc_plugin   \
    -I ../common/interface/ signup.proto

./node_modules/.bin/grpc_tools_node_protoc \
    --plugin=protoc-gen-ts=./node_modules/.bin/protoc-gen-ts \
    --ts_out=grpc_js:./src/lib/grpc/stubs  \
    -I ../common/interface/ signup.proto