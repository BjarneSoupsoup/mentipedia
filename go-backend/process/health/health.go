package health

import (
	"mentipedia/go-backend/rest"
	"net/http"
)

var isProcesHealthy = true

func MarkProcessUnhealthy() {
	isProcesHealthy = false
}

func RegisterHealthService() {
	rest.HTTP_ROUTER.Get("/health", func(w http.ResponseWriter, r *http.Request) {
		if isProcesHealthy {
			w.WriteHeader(200)
			w.Write([]byte("OK"))
		} else {
			w.WriteHeader(500)
			w.Write([]byte("KO"))
		}
	})
}
