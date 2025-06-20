package rest

import (
	"net/http"

	"github.com/go-chi/chi/v5"
)

const _HTTP_ADDRESS_API_REST = "0.0.0.0:10001"

var HTTP_ROUTER = chi.NewRouter()

// This function is blocking
func Serve() {
	http.ListenAndServe(_HTTP_ADDRESS_API_REST, HTTP_ROUTER)
}
