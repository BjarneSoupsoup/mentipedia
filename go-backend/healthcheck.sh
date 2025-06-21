#!/bin/bash

response=$(curl -o /dev/null -w "%{http_code}\n" -s "http://localhost:10001/health")

if [[ "$response" == "200" ]]; then
  exit 0
else
  exit 1
fi